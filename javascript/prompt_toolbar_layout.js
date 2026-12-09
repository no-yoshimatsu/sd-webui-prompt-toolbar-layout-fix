/* Copyright (C) 2026 no-yoshimatsu; SPDX-License-Identifier: AGPL-3.0-only.
 * Optional PAIO box/layout correction; no prompt/state/storage/input writes.
 */
(() => {
    'use strict';
    if (window.__FNEO_PROMPT_LAYOUT_TEST3__) return;
    const stats = {build:'forge-prompt-toolbar-layout-fix-test3',mounted:0,measurements:0};
    window.__FNEO_PROMPT_LAYOUT_TEST3__ = stats;
    const selector = ':is(#tab_txt2img, #tab_img2img) .physton-prompt';
    const heightClass = 'fptlf-height-test3', marginClass = 'fptlf-margin-test3';
    const tabsClass = 'fptlf-tabs-wrap-test3', capProperty = '--fptlf-header-cap-test3';
    const records = new Map(), dirty = new Set(), surfaces = new Set();
    let frame = null, themeWatcher = null;
    const ownClass = /^fptlf-.*-test3$/;
    const plainClasses = value => (value || '').split(/\s+/).filter(x => x && !ownClass.test(x)).sort().join(' ');
    const plainStyle = value => (value || '').split(';').filter(x => !x.trim().startsWith(capProperty+':')).join(';');
    function toggle(node, name, on) {
        if (node.classList.contains(name) !== on) node.classList.toggle(name,on);
    }
    function reset(root) {
        toggle(root,heightClass,false);toggle(root,marginClass,false);
        if (root.style.getPropertyValue(capProperty)) root.style.removeProperty(capProperty);
    }
    function inspect(root) {
        const record = records.get(root);
        if (!record || !root.isConnected) return;
        for (const [node] of record.sizes) if (!node.isConnected) {
            record.resize?.unobserve(node);record.sizes.delete(node);
        }
        const main = root.querySelector(':scope > .prompt-main');
        const header = main?.querySelector(':scope > .prompt-header');
        observeSize(record,root,true);
        if (header) observeSize(record,header,false);
        // Restore the upstream values only during relevant layout updates.
        // No wheel/scroll listeners or recurring measurements are installed.
        toggle(root,heightClass,false);toggle(root,marginClass,false);
        const headers = [...root.querySelectorAll('.group-tabs > .group-header')];
        for (const h of headers) toggle(h,tabsClass,false);
        if (!root.matches(selector) || !main || !header || !root.getClientRects().length) { reset(root);return; }
        stats.measurements++;
        const css = getComputedStyle(root), mainCss = getComputedStyle(main);
        const cap = parseFloat(mainCss.maxHeight);
        const mainRect = main.getBoundingClientRect(), headerRect = header.getBoundingClientRect();
        let bottom = headerRect.bottom;
        // Direct toolbar groups count; floating settings/completion menus do not.
        for (const child of header.children) {
            const c = getComputedStyle(child);
            if (c.display === 'none' || c.position === 'absolute' || c.position === 'fixed') continue;
            const r = child.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) bottom = Math.max(bottom,r.bottom+(parseFloat(c.marginBottom)||0));
        }
        const required = Math.ceil(bottom-mainRect.top+(parseFloat(mainCss.paddingBottom)||0)+
            (parseFloat(mainCss.borderBottomWidth)||0));
        const needsHeight = main.classList.contains('fold') && Number.isFinite(cap) &&
            headerRect.width > 0 && required > cap+1;
        if (needsHeight) {
            const value = required+'px';
            if (root.style.getPropertyValue(capProperty) !== value) root.style.setProperty(capProperty,value);
        } else if (root.style.getPropertyValue(capProperty)) root.style.removeProperty(capProperty);
        toggle(root,heightClass,needsHeight);
        toggle(root,marginClass,parseFloat(css.marginTop)<0 || parseFloat(css.marginBottom)<0);
        observeSize(record,root,true);observeSize(record,header,false);
        for (const h of headers) {
            observeSize(record,h,false);
            if (h.getClientRects().length && h.clientWidth > 0)
                toggle(h,tabsClass,h.scrollWidth > h.clientWidth+1);
        }
    }
    function queue(root) {
        if (root) dirty.add(root);else for (const r of records.keys()) dirty.add(r);
        if (frame !== null || !dirty.size) return;
        frame = requestAnimationFrame(() => {
            frame = null;
            const batch = [...dirty];dirty.clear();
            for (const r of batch) inspect(r);
            prune();
        });
    }
    function observeSize(record,node,widthOnly) {
        if (record.sizes.has(node)) return;
        record.sizes.set(node,{widthOnly,width:null,height:null});record.resize?.observe(node);
    }
    function relevant(record,root) {
        const target = record.target;
        if (!(target instanceof Element)) return false;
        if (record.type === 'childList' && [...(record.addedNodes || [])].some(node =>
            node instanceof Element && (node.matches('.prompt-main, .prompt-header, .group-tabs, .group-header') ||
                node.querySelector('.prompt-header, .group-tabs > .group-header')))) return true;
        if (record.type === 'attributes') {
            if (record.attributeName === 'class' && plainClasses(record.oldValue) === plainClasses(target.getAttribute('class'))) return false;
            if (target === root && record.attributeName === 'style' &&
                plainStyle(record.oldValue) === plainStyle(target.getAttribute('style'))) return false;
        }
        return target === root || !!target.closest('.prompt-header, .group-tabs > .group-header') ||
            target.matches('.prompt-main, .group-tabs');
    }
    function mount(root) {
        if (records.has(root) || !root.matches(selector)) return;
        const record = {sizes:new Map(),resize:null,mutation:null};records.set(root,record);
        if (typeof ResizeObserver === 'function') record.resize = new ResizeObserver(entries => {
            let changed = false;
            for (const e of entries) {
                const saved = record.sizes.get(e.target);if (!saved) continue;
                const {width,height} = e.contentRect;
                if (saved.width !== width || (!saved.widthOnly && saved.height !== height)) changed = true;
                saved.width = width;saved.height = height;
            }
            if (changed) queue(root);
        });
        record.mutation = new MutationObserver(list => {if (list.some(r => relevant(r,root))) queue(root);});
        record.mutation.observe(root,{subtree:true,childList:true,attributes:true,
            attributeFilter:['class','style'],attributeOldValue:true});
        observeSize(record,root,true);
        stats.mounted = records.size;queue(root);
    }
    function prune() {
        for (const [root,record] of records) if (!root.isConnected) {
            record.resize?.disconnect();record.mutation.disconnect();records.delete(root);dirty.delete(root);
        }
        stats.mounted = records.size;
    }
    function discover(surface) {
        surface.querySelectorAll(selector).forEach(mount);
        if (surfaces.has(surface)) return;
        surfaces.add(surface);
        const observer = new MutationObserver(list => {
            let removed = false;
            for (const r of list) {
                for (const node of r.addedNodes || []) {
                    if (!(node instanceof Element)) continue;
                    if (node.matches(selector)) mount(node);
                    node.querySelectorAll(selector).forEach(mount);
                }
                removed ||= (r.removedNodes?.length || 0)>0;
            }
            if (removed) prune();
        });
        observer.observe(surface,{subtree:true,childList:true});
    }
    function start() {
        if (!document.body) return;
        if (!themeWatcher) {
            themeWatcher = new MutationObserver(() => queue());
            for (const node of [document.body,document.documentElement]) if (node)
                themeWatcher.observe(node,{attributes:true,attributeFilter:['class','style']});
        }
        discover(document.body);
        try {const app = typeof gradioApp === 'function' ? gradioApp() : null;if (app && app!==document.body) discover(app);} catch (_) {}
    }
    window.addEventListener('resize',() => queue(),{passive:true});
    document.addEventListener('visibilitychange',() => {if (!document.hidden) queue();});
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded',start,{once:true});
    if (typeof onUiLoaded === 'function') onUiLoaded(start);
})();

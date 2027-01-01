function createNavList(links, side) {
    const items = links.map((it) => ({ ...it, cls: "nav-link" }));

    return bracketed(items, {
        BOX: `nav-list text-align-${side}`,
        BRACKET: "nav-bracket",
        SEP: "nav-sep",
    });
}

// links: [{ label, href }], or [[{ label, href }], ...] for one bracket per group
function createNavComponent(id = "site-nav", links, align = ALIGN.CENTER) {
    const side = getValidAlign(align);
    const grouped = Array.isArray(links[0]);

    if (!grouped) {
        const list = createNavList(links, side);
        if (id) list.id = id;
        return list;
    }

    const box = div("nav-groups");
    if (id) box.id = id;
    links.forEach((group) => box.appendChild(createNavList(group, side)));
    return box;
}

function renderNavComponent(parent, navId, links, align = ALIGN.CENTER) {
    if (!parent) return;
    const navComponent = createNavComponent(navId, links, align);
    if (!navComponent) return;
    parent.appendChild(navComponent);
}

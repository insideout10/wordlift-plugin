import {Blocks} from "../api/blocks";
import BlockFactory from "../api/block-factory";

const block = (name, content, innerBlocks = []) => ({
    name,
    clientId: `${name}-${content}`,
    attributes: {content},
    innerBlocks
});

it("analyzes the Advanced Editor Tools classic paragraph block", () => {
    // A post written only with `tadv/classic-paragraph` used to send empty content to wl_analyze.
    const blocks = Blocks.create(
        [block("tadv/classic-paragraph", "<p>Hello world</p>"), block("wordlift/classification", "")],
        {}
    );

    expect(blocks.html).toBe("<p>Hello world</p>");
});

it("collects text blocks nested in unsupported blocks", () => {
    const blocks = Blocks.create(
        [block("core/group", "", [block("core/paragraph", "one"), block("tadv/classic-paragraph", "two")])],
        {}
    );

    expect(blocks.html).toBe("one.\ntwo");
});

it("handles a newly inserted, empty classic paragraph block", () => {
    // core/freeform's `content` attribute has no default, so a new block has no `content`.
    const empty = {name: "tadv/classic-paragraph", clientId: "empty", attributes: {}, innerBlocks: []};
    const blocks = Blocks.create([block("core/paragraph", "one"), empty, block("core/freeform", undefined)], {});

    expect(blocks.html).toBe("one.\n.\n");
    expect(() => blocks.replace(/one/, "two")).not.toThrow();
});

it("does not support unknown blocks", () => {
    expect(BlockFactory.isSupported({name: "core/image"})).toBe(false);
    expect(BlockFactory.getBlock({name: "core/image"}, {}, 0)).toBeUndefined();
});

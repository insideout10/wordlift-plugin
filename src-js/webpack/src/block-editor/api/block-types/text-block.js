import {AbstractBlock} from "./abstract-block";

/**
 * Text block represents the blocks that keep their HTML in `attributes.content`, see `TEXT_BLOCK_NAMES` in
 * block-factory.js.
 */

export default class TextBlock extends AbstractBlock {

    constructor(block, dispatch, start) {
        super(block, dispatch, start);
        // core/freeform (and tadv/classic-paragraph, which reuses its attributes) has no default content: a newly
        // inserted, empty block has `content === undefined`.
        this._content = block.attributes.content || "";
    }

    apply() {
        if (this._dirty) {
            console.debug("Block.apply", {
                clientId: this.clientId,
                content: this.content,
                dispatch: this._dispatch,
                updateBlockAttributes: this._dispatch.updateBlockAttributes
            });
            // WP 5.0 returns undefined to this call.
            this._dispatch.updateBlockAttributes(this.clientId, {content: this.content});
            this._dirty = false;
        }
    }
}

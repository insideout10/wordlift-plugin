/**
 * Factory to create different types of the blocks.
 */

import TextBlock from "./block-types/text-block";
import ListBlock from "./block-types/list-block";
import TableBlock from "./block-types/table-block/table-block";

/**
 * Blocks whose HTML lives in `attributes.content`, analyzed as {@link TextBlock}.
 *
 * `tadv/classic-paragraph` is the Classic Paragraph block of Advanced Editor Tools (formerly TinyMCE Advanced), a
 * repeatable `core/freeform`: posts written with it have no `core/paragraph`, so analysis would get empty content.
 */
const TEXT_BLOCK_NAMES = ["core/paragraph", "core/freeform", "tadv/classic-paragraph"];

const BLOCK_TYPES = {
    "core/list": ListBlock,
    "core/table": TableBlock,
};

TEXT_BLOCK_NAMES.forEach(name => (BLOCK_TYPES[name] = TextBlock));

export default  class BlockFactory {

    /**
     * Whether the block's content is sent to analysis.
     *
     * @param {{name}} block A block from the block editor store.
     * @returns {boolean}
     */
    static isSupported( block ) {
        return Object.prototype.hasOwnProperty.call(BLOCK_TYPES, block.name);
    }

    static getBlock( block, dispatch, start) {
        if ( ! BlockFactory.isSupported( block ) ) {
            return undefined;
        }

        return new BLOCK_TYPES[block.name](block, dispatch, start);
    }

}

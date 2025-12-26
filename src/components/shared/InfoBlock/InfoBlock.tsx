import c from './InfoBlock.module.scss'
import type {InfoBlockProps} from '../../../types/types.ts';

export const InfoBlock = ({
                              text
                          }: InfoBlockProps) => {
    return (
        <div className={c.layout}>
            <p className={c.text}>{text}</p>
        </div>
    );
};

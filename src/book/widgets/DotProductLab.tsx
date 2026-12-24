import { useState } from 'react';
import { useLocalized } from '../localized';
import { dot } from '../math';
import { Frame, Slider, Stat } from './kit';
import { Arrow, Plane } from '../plane';

const DotProductLab = () => {
    const { l } = useLocalized();
    const [angle, setAngle] = useState(40);
    const [length, setLength] = useState(4);
    const u = [4, 0];
    const radians = (angle * Math.PI) / 180;
    const v = [length * Math.cos(radians), length * Math.sin(radians)];
    const product = dot(u, v);

    return (
        <Frame
            title={l('Turn the arrow', 'סובבו את החץ')}
            hint={l(
                'The blue arrow is fixed at (4, 0). The thick line is the shadow of the amber arrow on it.',
                'החץ הכחול קבוע ב-\u2066(4, 0)\u2069. הקו העבה הוא הצל של החץ הכתום עליו.'
            )}
        >
            <div className="grid items-center gap-5 sm:grid-cols-2">
                <Plane label={product.toFixed(1)}>
                    <line
                        x2={v[0]}
                        strokeWidth="0.35"
                        className="stroke-green-500/50"
                    />
                    <line
                        x1={v[0]}
                        y1={v[1]}
                        x2={v[0]}
                        strokeWidth="0.04"
                        strokeDasharray="0.2 0.15"
                        className="stroke-gray-500"
                    />
                    <Arrow to={u} color="blue" />
                    <Arrow to={v} color="amber" />
                </Plane>
                <div className="space-y-4">
                    <Slider
                        label={l('Angle', 'זווית')}
                        value={angle}
                        min={0}
                        max={180}
                        step={5}
                        format={(x) => `${x}°`}
                        onChange={setAngle}
                    />
                    <Slider
                        label={l('Length of the amber arrow', 'אורך החץ הכתום')}
                        value={length}
                        min={0.5}
                        max={5.5}
                        step={0.5}
                        format={(x) => x.toFixed(1)}
                        onChange={setLength}
                    />
                    <div className="grid grid-cols-2 gap-2" aria-live="polite">
                        <Stat
                            label={l('Dot product', 'מכפלה סקלרית')}
                            value={(Math.round(product * 10) / 10 || 0).toFixed(
                                1
                            )}
                        />
                        <Stat
                            label={l('Cosine', 'קוסינוס')}
                            value={(
                                Math.round(Math.cos(radians) * 100) / 100 || 0
                            ).toFixed(2)}
                        />
                    </div>
                </div>
            </div>
        </Frame>
    );
};

export default DotProductLab;

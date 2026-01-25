import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const HelloWorld: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const text = 'helloworld';
    const characters = text.split('');

    return (
        <div
            style={{
                flex: 1,
                textAlign: 'center',
                fontSize: '10em',
                fontFamily: 'sans-serif',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'white',
            }}
        >
            {characters.map((char, index) => {
                // Reverse the index for animation delay to start from right
                const reverseIndex = characters.length - 1 - index;

                const opacity = spring({
                    frame: frame - reverseIndex * 5, // 5 frames delay per character
                    fps,
                    config: {
                        damping: 200,
                    },
                });

                return (
                    <span
                        key={index}
                        style={{
                            opacity: opacity,
                            display: 'inline-block',
                            minWidth: char === ' ' ? '0.5em' : 'auto',
                        }}
                    >
                        {char}
                    </span>
                );
            })}
        </div>
    );
};

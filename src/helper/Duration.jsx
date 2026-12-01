import React from 'react';

const formatTime = (totalSeconds) => {
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [minutes, seconds]
        .map((val) => String(val).padStart(2, '0'))
        .join(':');
};

export default function DurationDisplay({ seconds }) {
    return <div>Duration: {formatTime(seconds)}</div>;
}
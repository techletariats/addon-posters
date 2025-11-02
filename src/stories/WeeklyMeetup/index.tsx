import React from "react";
import { Board } from "../../components/Board";

export namespace WeeklyMeetup {
    export interface Props extends Omit<Board.Props, 'width' | 'height'> {
        title: string;
    }
}

export function WeeklyMeetup({ title, ...props }: WeeklyMeetup.Props) {
    return (
        <Board style={{
            backgroundColor: 'green'
        }} {...props}>
            <text x={0} y={20} fill={'red'}>
                {title}
            </text>
        </Board>
    )
}

import React, { type BaseHTMLAttributes } from "react";

export namespace Board {
    export interface Props extends BaseHTMLAttributes<HTMLOrSVGElement> {
    }
}

export function Board({ children, ...props }: Board.Props) {
    return (
        <svg {...props}>
            {children}
        </svg>
    )
}

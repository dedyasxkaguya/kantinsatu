import { cn } from '@/lib/utils'
import React from 'react'

const Logo = ({size,className}:{size:number,className:string}) => {
    return (
        <svg width={size} height={size} viewBox="0 0 744 744" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <g filter="url(#filter0_d_224_348)">
                <rect x="50" y="48" width="640" height="640" rx="196" fill="url(#paint0_linear_224_348)" />
            </g>
            <path d="M182.394 531V233H236.794V388.2L221.994 383L348.794 233H417.194L298.394 373.8L301.594 335.4L420.794 531H356.794L276.794 399.8L236.794 447.4V531H182.394ZM494.278 531V279.4H436.678V233H548.678V531H494.278Z" fill="white" />
            <defs>
                <filter id="filter0_d_224_348" x="0" y="0" width="744" height="744" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="4" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_224_348" />
                    <feOffset dx="2" dy="4" />
                    <feGaussianBlur stdDeviation="24" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.0980392 0 0 0 0 0.403922 0 0 0 0 0.823529 0 0 0 1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_224_348" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_224_348" result="shape" />
                </filter>
                <linearGradient id="paint0_linear_224_348" x1="582.32" y1="128.583" x2="157.68" y2="607.417" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#88AEDB" />
                    <stop offset="1" stopColor="#4285F4" />
                </linearGradient>
            </defs>
        </svg>

    )
}

export default Logo
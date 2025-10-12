'use client';
import useTradingViewWidget from '@/hooks/useTradingViewWidget';
import { cn } from '@/lib/utils';
import React, { memo } from 'react';
interface TradingViewWidgetProps {
    title?: string;
    config: Record<string, unknown>;
    scriptUrl?: string;
    height?: number;
    className?: string;
}

const TradingViewWidget = ({
    title,
    config,
    scriptUrl,
    height,
    className
}: TradingViewWidgetProps) => {
    const containerRef = useTradingViewWidget(scriptUrl || "https://s3.tradingview.com/tv.js", config, height);




    return (
        <div>
            {title && <h3 className="text-2xl font-semibold mb-4 text-gray-100">{title}</h3>}
            <div className={cn('tradingview-widget-container', className)} ref={containerRef} >
                <div className="tradingview-widget-container__widget" style={{ height, width: "100%" }} />
            </div>
        </div>
    );

}

export default memo(TradingViewWidget);

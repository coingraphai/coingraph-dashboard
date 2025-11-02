import React, { useEffect, useRef } from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

let tvScriptLoadingPromise: Promise<any>;

declare namespace TradingView {
    interface WidgetOptions {
        // Define the properties and their types used in the widget constructor here
        // For example:
        autosize?: boolean;
        symbol: string;
        interval?: string;
        timezone?: string;
        theme?: string;
        style?: string;
        locale?: string;
        toolbar_bg?: string;
        enable_publishing?: boolean;
        allow_symbol_change?: boolean;
        container_id: string;
        // Add more properties as required
    }

    class widget {
        constructor(options: WidgetOptions);
        // Add any additional methods or properties used in the widget here
        // For example:
        on(event: string, callback: (event: any) => void): void;
    }
}

export default function TradingViewWidget() {
    const widgetContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const createWidget = () => {
            if (document.getElementById('tradingview_90561') && 'TradingView' in window) {
                const TradingViewWidget = TradingView.widget as typeof TradingView.widget;

                new TradingViewWidget({
                    autosize: true,
                    symbol: "NASDAQ:AAPL",
                    interval: "D",
                    timezone: "Etc/UTC",
                    theme: "light",
                    style: "1",
                    locale: "in",
                    toolbar_bg: "#f1f3f6",
                    enable_publishing: false,
                    allow_symbol_change: true,
                    container_id: "tradingview_90561"
                });
            }
        };

        if (!tvScriptLoadingPromise) {
            tvScriptLoadingPromise = new Promise((resolve) => {
                const script = document.createElement('script');
                script.id = 'tradingview-widget-loading-script';
                script.src = 'https://s3.tradingview.com/tv.js';
                script.type = 'text/javascript';
                script.onload = resolve;

                document.head.appendChild(script);
            });
        }

        tvScriptLoadingPromise.then(createWidget);

        return () => {
            // Cleanup: remove the widget and script when the component unmounts
            const tradingViewWidget = document.getElementById('tradingview_90561');
            if (tradingViewWidget) {
                tradingViewWidget.innerHTML = '';
            }

            const script = document.getElementById('tradingview-widget-loading-script');
            if (script) {
                script.remove();
            }
        };
    }, []);

    return (
        <React.Fragment>
            <Card>
                <Card.Header className="d-flex align-items-center gap-2">
                    <div className="flex-grow-1">
                        <h5 className="card-title mb-1">Bitcoin (BTCUSD)</h5>
                        <p className="text-muted mb-0">Cryptocurrency</p>
                    </div>
                    <div className="flex-shrink-0 hstack gap-2">
                        <button className="btn btn-success">Buy</button>
                        <button className="btn btn-danger">Sell</button>
                    </div>
                </Card.Header>
                <Card.Body>
                    <div className='tradingview-widget-container'>
                        <div id='tradingview_90561' ref={widgetContainerRef} style={{ height: '518px' }} />
                        <div className="tradingview-widget-copyright">
                            <Link to="https://in.tradingview.com/" rel="noopener nofollow" target="_blank">
                                <span className="blue-text">Track all markets on TradingView</span>
                            </Link>
                        </div>
                    </div>

                </Card.Body>
            </Card>
        </React.Fragment>

    );
}

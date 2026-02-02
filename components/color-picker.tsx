"use client";

import { useState, ChangeEvent } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check } from "lucide-react";

export default function ColorPicker() {
    const [color, setColor] = useState("#0f172a");
    const [copied, setCopied] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setColor(e.target.value);
        setCopied(false);
    };

    const copyColor = () => {
        navigator.clipboard.writeText(color);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-100 dark:bg-neutral-950 px-4">
            <Card className="w-full max-w-sm rounded-3xl border-2 border-neutral-300 dark:border-neutral-700 shadow-lg ring-1 ring-neutral-200 dark:ring-neutral-800">
                <CardContent className="p-6 space-y-6">

                    {/* Preview */}
                    <div
                        className="h-44 w-full rounded-2xl"
                        style={{ backgroundColor: color }}
                    />

                    {/* Hex + Copy */}
                    <div className="flex items-center gap-2">
                        <Input
                            readOnly
                            value={color.toUpperCase()}
                            className="text-center font-mono tracking-widest text-base"
                        />
                        <Button
                            onClick={copyColor}
                            size="icon"
                            variant="outline"
                            className="rounded-xl"
                        >
                            {copied ? (
                                <Check className="h-4 w-4 text-green-600" />
                            ) : (
                                <Copy className="h-4 w-4" />
                            )}
                        </Button>
                    </div>

                    {/* Picker */}
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-neutral-500">
                            Pick a color
                        </span>
                        <Input
                            type="color"
                            value={color}
                            onChange={handleChange}
                            className="h-10 w-14 p-0 border-none cursor-pointer bg-transparent"
                        />
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}

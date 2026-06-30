"use client"

import Link from "next/link"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { animated, useSpring } from "@react-spring/web";

export default function Navbar() {
    return (
        <nav>
            <h1 className="font-bold">d8l25</h1>
            <NavAnimation />

            <NavigationMenu>
                <NavigationMenuList className="flex gap-6">

                    <NavigationMenuItem>
                        <Link href="/">Home</Link>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                        <Link href="/projects">Projects</Link>
                    </NavigationMenuItem>

                    <NavigationMenuItem>
                        <Link href="/about">About</Link>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </nav>
    )
}

export function NavAnimation() {
    const styles = useSpring({
        from: {
            opacity: 0,
            y: -50
        },
        to: {
            opacity: 1,
            y: 0
        }
    });

    return (
        <animated.div
            style={{
                opacity: styles.opacity,
                transform: styles.y.to(y => `translateY(${y}px)`)
            }}
        >
            Hello React Spring
        </animated.div>
    );
}
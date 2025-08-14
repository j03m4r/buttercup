"use client";
import { useTexture } from "@react-three/drei";
import { Page } from "./Page";
import { useEffect, useState } from "react";

interface PageType {
    front: string;
    back: string;
};

export const pages: PageType[] = [
    {
        front: "front_cover",
        back: "white_page"
    },
    {
        front: "white_page",
        back: "white_page"
    },
    {
        front: "white_page",
        back: "white_page"
    },
    {
        front: "white_page",
        back: "white_page"
    },
    {
        front: "white_page",
        back: "issue_page"
    },
    {
        front: "ella_page",
        back: "white_page"
    },
    {
        front: "white_page",
        back: "white_page"
    },
]

pages.forEach((page) => {
    useTexture.preload(`/images/${page.front}.png`);
    useTexture.preload(`/images/${page.back}.png`);
})

export const Book = ({ page, setPage, ...props }: { page: number, setPage: (val: number) => void; }) => {
    const [delayedPage, setDelayedPage] = useState(page);

    useEffect(() => {
        let timeout: any;
        const goToPage = () => {
            setDelayedPage((delayedPage: number) => {
                if (page === delayedPage) {
                    return delayedPage; // ✓ returns number
                } else {
                    timeout = setTimeout(
                        () => {
                            goToPage();
                        },
                        Math.abs(page - delayedPage) > 2 ? 50 : 150
                    );
                    if (page > delayedPage) {
                        return delayedPage + 1; // ✓ returns number
                    }
                    if (page < delayedPage) { 
                        return delayedPage - 1; // ✓ returns number
                    }
                    return delayedPage;
                }
            });
        }; goToPage(); return () => {
            clearTimeout(timeout);
        };
    }, [page]);

    const handlePointerEnter = () => {
        if (delayedPage === 0) {
            document.body.style.cursor = 'pointer';
        }
    };

    const handlePointerLeave = () => {
        document.body.style.cursor = 'default';
    };

    const handleClick = () => {
        setPage(5);
        document.body.style.cursor = 'default';
    }

    return (
        <group {...props} rotation-y={-Math.PI / 1.85} onPointerEnter={handlePointerEnter} onPointerLeave={handlePointerLeave} onClick={handleClick}>
            {
                [...pages].map((pageData, index) => (
                    <Page key={index} number={index} page={delayedPage} opened={delayedPage > index} isClosed={delayedPage === 0 || delayedPage === pages.length}
                        {...pageData} />
                ))
            }
        </group>
    );
}

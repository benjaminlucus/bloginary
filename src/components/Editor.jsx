"use client";
import React, { useEffect } from "react";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";

export default function Editor({ form, setform, loading }) {
    const { quill, quillRef } = useQuill({
        theme: "snow",
        modules: {
            toolbar: [
                [{ header: [1, 2, false] }],
                ["bold", "italic", "underline"],
                [{ list: "ordered" }, { list: "bullet" }],
                ["link", "image"],
            ],
        },
    });

    useEffect(() => {
        if (quill) {
            quill.on("text-change", () => {
                setform((prev) => ({
                    ...prev,
                    content: JSON.stringify(quill.getContents()), // save Delta JSON
                }));
            });

        }
    }, [quill, setform]);

    return <div ref={quillRef} style={{ minHeight: "300px" }} />;
}

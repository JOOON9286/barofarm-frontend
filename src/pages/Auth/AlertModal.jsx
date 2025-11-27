"use client"

import { useEffect } from "react"
import "../../styles/pages/AlertModal.css"

function AlertModal({ isOpen, message, type = "info", duration = 2000, onClose }) {
    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                onClose && onClose()
            }, duration)

            return () => clearTimeout(timer)
        }
    }, [isOpen, duration, onClose])

    if (!isOpen) return null

    return (
        <div className={`alert-toast alert-${type}`}>
            <span>{message}</span>
        </div>
    )
}

export default AlertModal
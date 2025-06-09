"use client"

import { useState } from "react"

export const useCustomAlert = () => {
    const [alertState, setAlertState] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
        showCancel: false,
        confirmText: "확인",
        cancelText: "취소",
        onConfirm: null,
        onCancel: null,
    })

    const showAlert = ({
                           title = "알림",
                           message,
                           type = "info",
                           showCancel = false,
                           confirmText = "확인",
                           cancelText = "취소",
                           onConfirm,
                           onCancel,
                       }) => {
        setAlertState({
            isOpen: true,
            title,
            message,
            type,
            showCancel,
            confirmText,
            cancelText,
            onConfirm,
            onCancel,
        })
    }

    const hideAlert = () => {
        setAlertState((prev) => ({ ...prev, isOpen: false }))
    }

    // 편의 메서드들
    const showSuccess = (message, title = "성공") => {
        showAlert({ title, message, type: "success" })
    }

    const showError = (message, title = "오류") => {
        showAlert({ title, message, type: "error" })
    }

    const showWarning = (message, title = "경고") => {
        showAlert({ title, message, type: "warning" })
    }

    const showConfirm = (message, onConfirm, title = "확인") => {
        showAlert({
            title,
            message,
            type: "warning",
            showCancel: true,
            onConfirm,
        })
    }

    return {
        alertState,
        showAlert,
        hideAlert,
        showSuccess,
        showError,
        showWarning,
        showConfirm,
    }
}

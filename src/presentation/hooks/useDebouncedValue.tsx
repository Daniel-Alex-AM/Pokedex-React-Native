import React, { useEffect, useState } from 'react'

export const useDebouncedValue = (input: string = '', time: number = 1000) => {
    const [debouncedValue, setDebouncedValue] = useState(input)
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedValue(input)
        }, time)
        //funcion de limpieza
        return () => {
            // Antes de ejecutar un nuevo timeout, se ejecuta este procedimiento, limpiar efectos anteriores
            clearTimeout(timeout)
        }
    }, [input])

    return {
        debouncedValue
    }
}

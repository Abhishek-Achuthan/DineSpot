import { useRef } from "react"

const useDebounceHook = (delay:number) => {

    const timeOut = useRef<ReturnType<typeof setTimeout> | null>(null);

    return function <T extends (...args:never[]) => void>(cb:T,...arg:Parameters<T>) {
        if (timeOut.current !== null) {
            clearTimeout(timeOut.current);
        }

        timeOut.current = setTimeout(() => {
            cb(...arg)
        }, delay)
    };
}

export default useDebounceHook
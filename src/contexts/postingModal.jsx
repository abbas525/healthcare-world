import { createContext, useState } from "react";

export const ModalContext = createContext();


export const Provider = ({children}) => {
    const [modal, setModal] = useState(false);
    return (
        <ModalContext.Provider value={{modal, setModal}}>
            {children}
        </ModalContext.Provider>
    )
}
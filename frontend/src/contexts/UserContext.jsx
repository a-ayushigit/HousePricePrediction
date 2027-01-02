import axios from "axios";
import {createContext, useState, useEffect} from "react";

export const UserContext = createContext({});

export default function UserContextProvider({children}){
    const [user,setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=> {
        const getUser = async() => {
            try{
                const {data} = await axios.get("/auth/profile");
                console.log(data);
                setUser(data);


            }
            catch(e){
                console.log(e);
            }
            finally{
                setLoading(false);
            }
        };

        getUser();
    },[]);

    return (
        <UserContext.Provider value={{user, setUser, loading}}>{children}</UserContext.Provider>
    )
}
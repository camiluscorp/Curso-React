//import axios from "axios"
//import { useEffect, useRef, useState } from "react"
//import type { ReqResUserListResponse, User } from "../interfaces";

import { useUsers } from "../hooks/useUsers";
import { UsersRow } from "./UserRow";




export const UsersPage = () => {
const {users, nextPage, prevPage} = useUsers();
    
  return (
   <>
    <h3>Usuarios:</h3>
    <table>
        <thead>
            <tr>
                <th>Avatar</th>
                <th>Nombre</th>
                <th>Email</th>
            </tr>
        </thead>

        <tbody>
            {
                users.map(user => (
                <UsersRow key={user.id} user={user} />
                ) )
            }

            
        </tbody>
    </table>

    <div>
        <button onClick={() => prevPage()}>Prev</button>
        <button onClick={() => nextPage()}>Next</button>
    </div>
   </>
  )
}







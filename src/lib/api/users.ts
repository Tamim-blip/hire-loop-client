'use server'


import { fetchApi } from "../core/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;



export const getUsers = async() => {

   const res = await fetchApi(`${BASE_URL}/users`)

return res.json()
}

export async function getPremiumUser(userId : string){

    const res = await fetch(`${BASE_URL}/user/${userId}/premium`)

    return res.json()
}
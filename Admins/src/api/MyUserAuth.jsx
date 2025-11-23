import { useMutation } from "@tanstack/react-query";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

console.log(API_BASE_URL);

export const useCreateMyUser = ()=>{
    const createMyUserRequest = async (email, password)=>{
        const response = await fetch(`${API_BASE_URL}/api/v1/auth/admin/register`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({email, password}),
        })

        if(!response.ok) throw new Error("error in creating user");

        return response.json();
    }

     const {
        mutateAsync: createMyUser,
        isPending,
        isError,
        isSuccess
    } = useMutation({
        mutationFn: createMyUserRequest,
    });

    return {
        createMyUser,
        isPending,
        isError,
        isSuccess
    }
}
export const restaurantApi = {
    GET_RESTAURANT : (id:string)=> `/${id}`,
    GET_ALL_RESTAURANTS : (input:{page:number,limit:number,query?:string}) => {
        const params = new URLSearchParams({
            page:String(input.page),
            limit:String(input.limit),
        });

        if(input.query) {
            params.set('query',input.query);
        }

        return `/?${params.toString()}`;
    },
    REMOVE_RESTAURANT : (id:string) => `/${id}`,
    CREATE_RESTAURANT : '/',
    UPDATE_RESTAURANT :(id:string)=> `/${id}`,
}
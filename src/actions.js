export const  fetchPosts=()=> {
    return async (dispatch) =>{
        dispatch( {type : "FETCH_START"})
         try {
            const res = await fetch ("https://jsonplaceholder.typicode.com/posts")
            const data = await res.json()
            dispatch ({type : " FETCH_SUCCESS" , payload : data})

         }catch (e){
            dispatch ({type : "FETCH_ERROR" , pyload : e.message})

         }
    }
}
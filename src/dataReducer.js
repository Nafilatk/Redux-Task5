const initialstate={
    loading : false,
    data :[],
    error : null,
}

 function dataReducer(state=initialstate,action){
    switch(action.type){
        case "FETCH_START":
            return {...state, loading: true, error:null}
        case "FETCH_SUCCESS":
            return {...state, loading: false, error: action.payload}
        case "FETCH_ERROR":
            return {...state, loading: false, error: action.payload}
        default:
            return state
    }
}

export default dataReducer
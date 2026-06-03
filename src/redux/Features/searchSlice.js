import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: "",
        activeTab: "photos",
        results: [],
        loading: false,
        error: null,
        currentPage: 1,
    },

    reducers: {
        setQuery: (state, action) => {
            state.query = action.payload;
        },

        setActiveTabs: (state, action) => {
            state.activeTab = action.payload;
        },

        setCurrentPage: (state, action) => {
            state.currentPage = action.payload;
        },

        setResults: (state, action) => {
            state.results = action.payload;
            state.loading = false;
        },

        setLoading: (state) => {
            state.loading = true;
            state.error = null;
        },

        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },

        clearResults: (state) => {
            state.results = [];
        },
    },
});

export const {
    setQuery,
    setActiveTabs,
    setCurrentPage,
    setLoading,
    setResults,
    setError,
    clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;
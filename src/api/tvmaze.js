import axios from 'axios';

const BASE_URL = 'https://api.tvmaze.com';

export const searchShows=async(query)=>{
    const res =await axios.get(`${BASE_URL}/search/shows?q=${query}`);
    return res.data;
}

export const getShowsDetails=async(id)=>{
    const res =await axios.get(`${BASE_URL}/shows/${id}`);
    return res.data;
}

export const getEpisodes=async(id)=>{
    const res = await axios.get(`${BASE_URL}/shows/${id}/episodes`);
    return res.data;
}
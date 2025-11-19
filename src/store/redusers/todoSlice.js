import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API = "http://localhost:3000/data";

export const getData = createAsyncThunk("todos/getData", async (e) => {
  try {
    let res = await fetch(API);
    let data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
  }
});

export const deleteData = createAsyncThunk(
  "todos/deleteData",
  async (id, { dispatch }) => {
    try {
      let res = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });
      let data = await res.json();
      console.log(data);
      dispatch(getData());
    } catch (error) {
      console.error(error);
    }
  }
);

export const addData = createAsyncThunk(
    "todos/addData", 
    async (new1, { dispatch }) => {
  try {
    let res = await fetch(URL, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(new1)
    })
    let data = await res.json();
    console.log(data);
    dispatch(getData())
  } catch (error) {
    console.error(error);
  }
});


export const todosSlice = createSlice({
  name: "todos",
  initialState: {
    value: 0,
    data: [],
    dataById: {},
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
      state.data = action.payload;
    });
  },
});

export const { increment, decrement, incrementByAmount } = todosSlice.actions;

export default todosSlice.reducer;

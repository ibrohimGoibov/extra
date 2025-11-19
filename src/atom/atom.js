import { atom } from "jotai";
export const dataAtom = atom([]);
const URL = 'http://localhost:3000/data'
export const getAtom = atom(null, async(get, set) => {
    try {
    let res = await fetch(URL);
    let data = await res.json();
    set(dataAtom, data)
  } catch (error) {
    console.error(error);
  }
})


export const deleteAtom = atom(null, async(get, set, id) => {
    try {
        await fetch(`${URL}/${id}`, {
            method: "DELETE",
          });
          set(getAtom);
    } catch (error) {
          console.error(error);
    }
})


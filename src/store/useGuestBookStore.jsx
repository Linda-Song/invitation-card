import {create} from "zustand";

const useGuestBookStore = create((set) => ({
  guestBook:[],
  addContact:(name,phone,message) => 
    set((state) => ({
      guestBook:[...state.guestBook,{id: Date.now(), name, phone,message}],
    })),
}))

export default useGuestBookStore;

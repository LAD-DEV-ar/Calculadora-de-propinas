import type { menuItem } from "../types"

type MenuItemsProps = {
  item: menuItem
  addItem: (item : menuItem) => void
}

export default function menuCosas({item, addItem} : MenuItemsProps) {
  return (
    <button
    className=" border-2 rounded-lg border-teal-400 hover:bg-teal-200 w-full p-2 flex justify-between cursor-pointer"
    onClick={() => addItem(item)}
    >
      <p>{item.name}</p>
      <p className=" font-black">${item.price}</p>
    </button>
  )
}

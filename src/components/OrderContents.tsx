import { FormateoMoney } from "../helpers"
import type { OrderItem } from "../types"

type OrderContentsProps = {
    order: OrderItem[]
}

export default function OrderContents({order} : OrderContentsProps) {
  return (
    <div>
        <h2 className='font-black text-4xl'>Consumo</h2>

        <div className="space-y-3 mt-5">
            {order.length === 0 ? 
            <p className="text-center">La Orden Esta Vacia</p>
                :
            (
                order.map(item => (
                    <div key={item.id} className="flex justify-between items-center border-t border-gray-400 py-5 last-of-type:border-b">
                        <div>
                            <p className="text-lg">
                                {item.name} - {FormateoMoney(item.price)}
                            </p>
                            <p className="font-black">
                                Cantidad: {item.quantity} - {FormateoMoney(item.price * item.quantity)}
                            </p>
                        </div>
                        <button className="cursor-pointer bg-red-800 h-8 w-8 rounded-full text-white font-black">
                            X
                        </button>
                    </div>
                ))
            )
            }
        </div>
    </div>
  )
}

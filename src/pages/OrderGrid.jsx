import { OrderGridHeader } from "./OrderGridHeader";
import { OrderGridDetails } from "./OrderGridDetails";

export function OrderGrid({orders}) {
    return (
        <>
            <div className="orders-grid">
                {orders.map((order) => {
                    return (
                        <div key={order.id} className="order-container">
                            <OrderGridHeader order={order}/>
                            <OrderGridDetails order={order}/>
                        </div>
                    );
                })}
            </div>
        </>
    )
}
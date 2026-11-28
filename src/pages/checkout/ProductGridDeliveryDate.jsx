import dayjs from "dayjs";

export function ProductGridDeliveryDate({deliveryOptions, cartItem}) {
    const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
        return deliveryOption.id === cartItem.deliveryOptionId;
    });

    return (
        <>
            <div className="delivery-date">
                Delivery Date : {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            </div>
        </>
    )
}
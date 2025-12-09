import { PaymentFormInputs, paymentFormSchema, ShipingFormInputs } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { SubmitErrorHandler, useForm } from "react-hook-form";

export const PaymentForm= () => {
   
    const {register,handleSubmit,formState:{errors},}=useForm<PaymentFormInputs>({
        resolver:zodResolver(paymentFormSchema),
    });

    const router=useRouter();

    const handlePaymentForm:SubmitErrorHandler<ShipingFormInputs> = (data)=>{
    
    }

    return (
        <form className="flex flex-col gap-4 " onSubmit={handleSubmit(handlePaymentForm)}>
            <div className="flex flex-col gap-1">
                <label htmlFor="carHolder" className="text-sm text-gray-500 font-medium">Name</label>
                <input type="text" id="cardHolder" placeholder="Jhon Doe" {...register('cardHolder')} className="border-b border-gray-200  py-2 outline-none text-sm " />
                {errors.cardHolder && <p className="text-red-500 text-xs">{errors.cardHolder.message}</p>}

            </div>
             <div className="flex flex-col gap-1">
                <label htmlFor="cardNumber" className="text-sm text-gray-500 font-medium">CardNumber</label>
                <input type="text" id="cardNumber" placeholder='12345612321' {...register('cardNumber')} className="border-b border-gray-200  py-2 outline-none text-sm " />
                {errors.cardNumber && <p className="text-red-500 text-xs">{errors.cardNumber.message}</p>}

            </div>
             <div className="flex flex-col gap-1">
                <label htmlFor="expeationDate" className="text-sm text-gray-500 font-medium">ExpeationDate</label>
                <input type="text" id="expeationDate" placeholder="01/32" {...register('expeationDate')} className="border-b border-gray-200  py-2 outline-none text-sm " />
                {errors.expeationDate && <p className="text-red-500 text-xs">{errors.expeationDate.message}</p>}

            </div>
             <div className="flex flex-col gap-1">
                <label htmlFor="cvv" className="text-sm text-gray-500 font-medium">CVV</label>
                <input type="text" id="cvv" placeholder="123" {...register('cvv')} className="border-b border-gray-200  py-2 outline-none text-sm " />
                {errors.cvv && <p className="text-red-500 text-xs">{errors.cvv.message}</p>}
            </div>
            <div className="flex items-center gap-2 mt-4">
                <Image src={'/klarna.png'} alt="klarna" width={50} height={24} className="rounded-md"/>
                <Image src={'/cards.png'} alt="cards" width={50} height={24} className="rounded-md"/>
                <Image src={'/stripe.png'} alt="stripe" width={50} height={24} className="rounded-md"/>


            </div>
           <button 
                type="submit"
                className="w-full bg-gray-800 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2 hover:bg-gray-900 transition-all duration-300" >
                        ChechOut
                        <ShoppingCart className="w-3 h-3 "/>
            </button>
        </form>     
    )
};

export default PaymentForm;
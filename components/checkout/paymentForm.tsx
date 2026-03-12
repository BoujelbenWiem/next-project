
import Image from 'next/image';
import './PaymentForm.scss';
const PaymentForm = ({ selectedMethod, onChange }: { selectedMethod: string; onChange: (method: string) => void }) => {
    
    return (
        <div className="payment-form">
            
            
                <label>
                    
                    <input type="radio" name="payment" value="credit-card" checked={selectedMethod === "credit-card"} onChange={() => onChange("credit-card")} required />
                    Credit Card
                    <Image src="/Visa.png" alt="Visa" width={40} height={40} style={{ objectFit: 'contain' , marginRight: '8px'}} />
                    <Image src="/Mastercard.png" alt="Mastercard" width={40} height={40} style={{ objectFit: 'contain', marginRight: '8px' }} />
                </label>
                <label>
                   
                    <input type="radio" name="payment" value="paypal" checked={selectedMethod === "paypal"} onChange={() => onChange("paypal")} required />
                    PayPal
                     <Image src="/PayPal.png" alt="PayPal" width={40} height={40} style={{ objectFit: 'contain', marginRight: '8px' }} />
                </label>
                <label>
                    <input type="radio" name="payment" value="bank-transfer" checked={selectedMethod === "bank-transfer"} onChange={() => onChange("bank-transfer")} required />
                    Bank Transfer
                </label>
        </div>
    )
}

export default PaymentForm;

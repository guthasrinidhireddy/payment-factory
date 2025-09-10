// Abstract Product
class Payment {
  pay(amount) {
    throw new Error("Method not implemented.");
  }
}

// Concrete Products
class UpiPayment extends Payment {
  pay(amount) {
    return `Paid ₹${amount} using UPI.`;
  }
}

class WalletPayment extends Payment {
  pay(amount) {
    return `Paid ₹${amount} using Wallet.`;
  }
}

class CODPayment extends Payment {
  pay(amount) {
    return `Payment of ₹${amount} will be collected on delivery (COD).`;
  }
}

class CreditCardPayment extends Payment {
  pay(amount) {
    return `Paid ₹${amount} using Credit Card.`;
  }
}

// Abstract Factory
class PaymentFactory {
  static createPayment(type) {
    switch (type) {
      case 'upi':
        return new UpiPayment();
      case 'wallet':
        return new WalletPayment();
      case 'cod':
        return new CODPayment();
      case 'creditcard':
        return new CreditCardPayment();
      default:
        throw new Error("Invalid payment type");
    }
  }
}

// Client Code
function processPayment() {
  const select = document.getElementById("paymentSelect");
  const resultDiv = document.getElementById("result");
  const paymentType = select.value;

  if (!paymentType) {
    resultDiv.textContent = "Please select a payment method.";
    resultDiv.style.color = "red";
    return;
  }

  const payment = PaymentFactory.createPayment(paymentType);
  const message = payment.pay(500);
  resultDiv.textContent = message;
  resultDiv.style.color = "green";
}

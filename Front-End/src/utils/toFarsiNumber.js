export default function toFarsiNumber(n) {
    const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    const formattedNumber = n.toLocaleString('en-US');
    const farsiPrice = formattedNumber.toString().replace(/\d/g, x => farsiDigits[x])

    return farsiPrice;
}



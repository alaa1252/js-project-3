function calculate() {

  const billValue = document.getElementById("bill").value
  const taxValue = document.getElementById("tax").value
  const tipValue = document.getElementById("tip").value
  const code = document.getElementById("code").value

  let bill = Number(billValue)
  let taxP = Number(taxValue)
  let tipP = Number(tipValue)

  var message = ""

  console.log(typeof bill, typeof taxP, typeof tipP, typeof code)

  const valid =
    !isNaN(bill) && bill > 0 &&
    !isNaN(taxP) && taxP >= 0 &&
    !isNaN(tipP) && tipP >= 0

  if (!valid) {
    document.getElementById("output").textContent = "Invalid input"
    return
  }

  const taxAmount = bill * (taxP / 100)
  const tipAmount = bill * (tipP / 100)

  let total = bill + taxAmount + tipAmount

  let discount = 0
  const upperCode = code.trim().toUpperCase()

  const isVIP = upperCode === "VIP"
  const isStudent = upperCode === "STUDENT"

  if (isVIP && (total > 200 || bill > 150)) {
    discount = total * 0.10
  }

  if (isStudent && total >= 50) {
    discount += 10
  }

  total -= discount

  message = "Bill: " + bill
  message += `\nTax: ${taxAmount.toFixed(2)}`
  message += `\nTip: ${tipAmount.toFixed(2)}`
  message += `\nDiscount: ${discount.toFixed(2)}`
  message += `\nTotal: ${total.toFixed(2)}`
  message += `\nVIP: ${isVIP} | STUDENT: ${isStudent}`

  document.getElementById("output").textContent = message

}
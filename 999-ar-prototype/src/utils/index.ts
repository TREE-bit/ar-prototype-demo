export function currency(amount: number | string, isShowSymbol: boolean = true) {
  const symbol = localStorage.getItem("currency") || "INR";
  const language = localStorage.getItem("language") || "en"
  // 将输入转换为数字，确保它是有效的
  const number = parseFloat(amount as string) || 0;
  // 检查输入是否为有效数字
  if (isNaN(number)) {
    return "Invalid input";
  }

  // 使用 toLocaleString 方法将数字格式化为货币形式
  // 并设置最多保留两位小数 , 如果不展示默认的货币符号，就传参false；
  const config = isShowSymbol ? {
    style: "currency",
    currency: symbol, // 可根据需要更改货币符号
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  } :{
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };
  const formattedCurrency = number.toLocaleString(language, config);

  return formattedCurrency;
}

export function calculatePercentage(numerator: number, denominator: number) {
  if (denominator === 0) {
    return "0%";
  }

  const percentage = (numerator / denominator) * 100;
  const roundedPercentage = percentage.toFixed(2); // 保留两位小数

  return roundedPercentage + "%";
}

export function formatOrder(order: number) {
  if(!order) return order;
  if (order.length > 10) {
    return `${order.slice(0, 2)}...${order.slice(-8)}`;
  }else{
    return order;
  }
}
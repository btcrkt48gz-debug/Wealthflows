export function generateRandomEarnings(min: number = 2530, max: number = 23543): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateChartData() {
  const baseValues = [15000, 12000, 18000, 20780, 16890, 21390, 23543];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return days.map((day, index) => {
    const variance = Math.random() * 1000 - 500;
    const adjustedValue = Math.max(1500, Math.min(4500, baseValues[index] + variance));
    return {
      name: day,
      amount: Math.floor(adjustedValue)
    };
  });
}

export function generateDynamicEarnings(): number {
  return generateRandomEarnings(2530, 4780);
}

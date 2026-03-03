import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const inputs = {
    earnings: document.getElementById('earnings'),
    interest: document.getElementById('interest'),
    taxes: document.getElementById('taxes'),
    depreciation: document.getElementById('depreciation'),
    amortization: document.getElementById('amortization'),
  };

  const totalDisplay = document.getElementById('total-ebitda');

  function formatCurrency(value) {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  function calculateEBITDA() {
    let total = 0;
    
    // Get values, default to 0 if empty or invalid
    const earnings = parseFloat(inputs.earnings.value) || 0;
    const interest = parseFloat(inputs.interest.value) || 0;
    const taxes = parseFloat(inputs.taxes.value) || 0;
    const depreciation = parseFloat(inputs.depreciation.value) || 0;
    const amortization = parseFloat(inputs.amortization.value) || 0;

    // EBITDA = Net Income + Interest + Taxes + Depreciation + Amortization
    total = earnings + interest + taxes + depreciation + amortization;

    totalDisplay.textContent = formatCurrency(total);
  }

  // Add event listeners to all inputs
  Object.values(inputs).forEach(input => {
    input.addEventListener('input', calculateEBITDA);
  });
});

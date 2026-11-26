export function VariantSelector({
  options = [],
  variants = [],
  selectedOptions = {},
  onChangeOption,
}) {
  if (!options || options.length === 0) return null

  // Ignore single "Title" option with value "Default Title"
  const isDefaultSingleOption =
    options.length === 1 &&
    options[0].name.toLowerCase() === 'title' &&
    options[0].values.length === 1 &&
    options[0].values[0] === 'Default Title'

  if (isDefaultSingleOption) return null

  return (
    <div className="space-y-6">
      {options.map((option) => {
        const optionName = option.name
        const currentValue = selectedOptions[optionName]

        return (
          <div key={option.id || optionName} className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-widest font-semibold text-stone-900">
                {optionName}
              </span>
              <span className="text-stone-500 font-medium">{currentValue}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {option.values.map((val) => {
                const isSelected = currentValue === val

                // Check if this option value is available in any variant
                const matchingVariant = variants.find((v) => {
                  const node = v.node || v
                  return (
                    node.selectedOptions?.some(
                      (so) => so.name === optionName && so.value === val
                    ) && node.availableForSale
                  )
                })

                const isOptionInStock = Boolean(matchingVariant)

                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onChangeOption(optionName, val)}
                    className={`min-w-[48px] px-3.5 py-2 text-xs font-medium rounded-sm border transition-all ${
                      isSelected
                        ? 'border-stone-950 bg-stone-950 text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                    } ${
                      !isOptionInStock
                        ? 'opacity-50 relative line-through cursor-pointer'
                        : ''
                    }`}
                  >
                    {val}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

import React from "react"

const FaqItem = ({ question, answer }) => {
  return (
    <div className="py-3.5 sm:py-4 max-xl:break-words">
      <dt className="text-base font-bold text-gray-900 dark:text-gray-100">
        {question}
      </dt>
      <dd className="mt-1.5 text-base leading-6 text-gray-700 dark:text-gray-300">
        {answer}
      </dd>
    </div>
  )
}

export default FaqItem

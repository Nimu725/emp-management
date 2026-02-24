import React from 'react'

const USD = ({value}) => {
    return (
        <div>
            <h2 className="text-lg m-2">
                US Dollar: ${value.toFixed(2)}
            </h2>
        </div>
    )
}

export default USD
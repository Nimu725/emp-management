import React from 'react'

const Dinar = ({value}) => {
    return (
        <div>
            <h2 className="text-lg m-2">
                Dinar: {value.toFixed(2)}
            </h2>
        </div>
    )
}

export default Dinar
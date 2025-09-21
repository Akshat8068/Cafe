const ComboItemBottom = ({combo,add,addfun}) => {
    return (
        <>
            <div className='Combo-item-bottom-padding'>
                <h3 className='Combo-item-bottom-title'>{ combo.comboname}</h3>
                <p className='Combo-item-bottom-description'>{combo.combodes}</p>
                <div className='flex'>
                    <span className="Combo-item-bottom-price-tag">₹{combo.comboprice}</span>
                    <button onClick={()=>addfun()} className="Add-to-cart">{add}</button>
                </div>
            </div>
        </>
    )
}
export default ComboItemBottom
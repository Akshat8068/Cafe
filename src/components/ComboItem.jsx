import ComboItemBottom from './ComboItemBottom'
const ComboItem = ({combo,add,addfun}) => {
    return (
        <>
            <div className='Combo-item'>
                <div className='Combo-item-top'>
                    <img src={combo.comboimg} className='Combo-item-image' alt="" />
                    <div className='badge'>{combo.badge}</div>
                </div>
                <ComboItemBottom combo={combo} add={add} addfun={addfun} />
            </div>
        </>
    )
}
export default ComboItem
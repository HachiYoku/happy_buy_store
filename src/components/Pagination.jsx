import React from 'react'

const Pagination = ({currentPage,totalPages,pageNumbers,handlePageChange}) => {
  return (
    <div className="d-flex justify-content-center mt-4 gap-2">
        <button onClick={()=>{handlePageChange(currentPage-1)}} className='btn btn-outline-primary' disabled={currentPage===1}>Previous</button>
        {
          pageNumbers.map((pageNumber) => {
            return <button key={pageNumber} onClick={() => handlePageChange(pageNumber)} className={`btn ${currentPage === pageNumber ? 'btn-primary':'btn-outline-primary'}`}>{pageNumber}</button>
          })
        }
        <button onClick={()=>{handlePageChange(currentPage+1)}} className='btn btn-outline-primary' disabled={currentPage===totalPages}>Next</button>
      </div>
  )
}

export default Pagination
// get
export const loadInstalled = () => {
  try {
    const data = localStorage.getItem('-installed')
    return data ? JSON.parse(data) : []
  } catch (err) {
    console.log(err)
    return []
  }
}

// save
export const updateList = app => {
  const installed = loadInstalled
  try {
    const isDuplicate = installed.some(p => p.id === app.id)
    if (isDuplicate) return alert('Already added in wishlist')
    const updatedWishlist = [...installed, app]
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))
  } catch (err) {
    console.log(err)
  }
}

// delete
export const removeFromWishlist = id => {
  const installed = loadInstalled()
  try {
    const updatedInstalled = installed.filter(p => p.id !== id)
    localStorage.setItem('wishlist', JSON.stringify(updatedInstalled))
  } catch (err) {
    console.log(err)
  }
}
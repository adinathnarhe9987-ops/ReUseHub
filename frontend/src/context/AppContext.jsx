import { useCallback, useEffect, useState } from 'react'
import {
  INITIAL_ACTIVITY,
  INITIAL_ITEMS,
  INITIAL_USER,
  INITIAL_USER_DONATIONS,
  INITIAL_USER_REQUESTS,
} from '../data/mockData'
import {
  clearStoredToken,
  fetchCurrentUser,
  getStoredToken,
  loginUser,
  registerUser,
  setStoredToken,
} from '../services/api'
import { AppContext } from './useApp'

function mapApiUserToState(apiUser) {
  return {
    id: apiUser.id,
    name: apiUser.full_name,
    email: apiUser.email,
    phone: apiUser.phone || '',
    neighborhood: apiUser.location || INITIAL_USER.neighborhood,
    isAuthenticated: true,
  }
}

export function AppProvider({ children }) {
  const [items, setItems] = useState(INITIAL_ITEMS)
  const [userDonations, setUserDonations] = useState(INITIAL_USER_DONATIONS)
  const [userRequests, setUserRequests] = useState(INITIAL_USER_REQUESTS)
  const [activity, setActivity] = useState(INITIAL_ACTIVITY)
  const [user, setUser] = useState(INITIAL_USER)
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3500)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  useEffect(() => {
    const token = getStoredToken()
    if (!token) return undefined

    let active = true
    fetchCurrentUser(token)
      .then((apiUser) => {
        if (active) {
          setUser(mapApiUserToState(apiUser))
        }
      })
      .catch(() => {
        clearStoredToken()
      })

    return () => {
      active = false
    }
  }, [])

  const addDonation = useCallback(
    (newItem) => {
      const id = `item-${Date.now()}`
      const createdItem = {
        id,
        title: newItem.title.trim(),
        category: newItem.category,
        condition: newItem.condition,
        location: newItem.location.trim(),
        distance: '0.5 km away',
        image: newItem.image || '/images/planter.svg',
        donor: user.name || 'Community Member',
        donorRating: 5.0,
        postedAt: 'Just now',
        pickupWindow: 'Flexible',
        co2SavedKg: 15,
        featured: false,
        status: 'Available',
        description: newItem.description.trim(),
      }

      setItems((prev) => [createdItem, ...prev])
      setUserDonations((prev) => [
        {
          id: `don-${Date.now()}`,
          title: createdItem.title,
          category: createdItem.category,
          condition: createdItem.condition,
          location: createdItem.location,
          image: createdItem.image,
          status: 'Available',
          views: 1,
          requestsCount: 0,
          postedAt: 'Just now',
          co2SavedKg: 15,
        },
        ...prev,
      ])
      setActivity((prev) => [
        {
          id: `act-${Date.now()}`,
          type: 'listed',
          title: `Listed ${createdItem.title}`,
          subtitle: `Shared in ${createdItem.location}`,
          time: 'Just now',
        },
        ...prev,
      ])
      showToast(`"${createdItem.title}" is now live in the Marketplace!`)
      return createdItem
    },
    [showToast, user.name],
  )

  const requestItem = useCallback(
    (item) => {
      const alreadyRequested = userRequests.some((r) => r.itemId === item.id)
      if (alreadyRequested) {
        showToast(`You have already requested "${item.title}".`, 'info')
        return
      }

      const newRequest = {
        id: `req-${Date.now()}`,
        itemId: item.id,
        title: item.title,
        donor: item.donor,
        location: item.location,
        image: item.image,
        status: 'Pending Response',
        requestedAt: 'Just now',
      }

      setUserRequests((prev) => [newRequest, ...prev])
      setActivity((prev) => [
        {
          id: `act-${Date.now()}`,
          type: 'request',
          title: `Requested ${item.title}`,
          subtitle: `Message sent to ${item.donor} in ${item.location}`,
          time: 'Just now',
        },
        ...prev,
      ])
      showToast(`Request sent to ${item.donor} for "${item.title}"!`)
    },
    [showToast, userRequests],
  )

  const cancelRequest = useCallback(
    (requestId) => {
      setUserRequests((prev) => prev.filter((r) => r.id !== requestId))
      showToast('Item request cancelled.', 'info')
    },
    [showToast],
  )

  const toggleDonationStatus = useCallback(
    (donationId) => {
      setUserDonations((prev) =>
        prev.map((d) =>
          d.id === donationId
            ? { ...d, status: d.status === 'Available' ? 'Claimed' : 'Available' }
            : d,
        ),
      )
      showToast('Donation status updated.')
    },
    [showToast],
  )

  const registerAccount = useCallback(
    async (payload) => {
      const data = await registerUser(payload)
      setStoredToken(data.access_token)
      const mapped = mapApiUserToState(data.user)
      setUser(mapped)
      showToast(`Welcome to ReUseHub, ${mapped.name}!`)
      return mapped
    },
    [showToast],
  )

  const loginAccount = useCallback(
    async (payload) => {
      const data = await loginUser(payload)
      setStoredToken(data.access_token)
      const mapped = mapApiUserToState(data.user)
      setUser(mapped)
      showToast(`Welcome back, ${mapped.name}!`)
      return mapped
    },
    [showToast],
  )

  const logoutUser = useCallback(() => {
    clearStoredToken()
    setUser(INITIAL_USER)
    showToast('Signed out of ReUseHub.', 'info')
  }, [showToast])

  return (
    <AppContext.Provider
      value={{
        items,
        userDonations,
        userRequests,
        activity,
        user,
        toasts,
        showToast,
        dismissToast,
        addDonation,
        requestItem,
        cancelRequest,
        toggleDonationStatus,
        registerAccount,
        loginAccount,
        logoutUser,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

const API_BASE_URL = 'http://localhost:4000'

export async function getTickets() {
    const token = localStorage.getItem('token')
    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/tickets`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })
    if (!response.ok) {
        throw new Error('שגיאה בטעינת טיקטים')
    }
    const data = await response.json()
    return data
}

export async function getTicketById(id) {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('שגיאה בטעינת טיקט')
    }

    const data = await response.json()
    return data
}

export async function createTicket(ticketData) {
    const token = localStorage.getItem('token')
    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }
    const response = await fetch(`${API_BASE_URL}/tickets`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(ticketData)
    })
    if (!response.ok) {
        throw new Error('שגיאה בהוספת טיקט חדש')
    }
    const data = await response.json()
    return data
}

export async function updateTicket(id, updates) {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
    })

    if (!response.ok) {
        throw new Error('שגיאה בעדכון טיקט')
    }

    const data = await response.json()
    return data
}

export async function deleteTicket(id) {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('שגיאה במחיקת טיקט')
    }

    return { success: true }
}


export async function getComments(ticketId) {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}/comments`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('שגיאה בקבלת תגובה')
    }

    const data = await response.json()
    return data
}

export async function addComment(ticketId,content) {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}/comments`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
         body: JSON.stringify({ content }),
    })

    if (!response.ok) {
        throw new Error('שגיאה בהוספת תגובה')
    }

    const data = await response.json()
    return data
}

export async function getStatuses() {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/statuses`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('שגיאה בטעינת סטטוסים')
    }

    const data = await response.json()
    return data
}

export async function getPriorities() {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/priorities`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('שגיאה בטעינת עדיפויות')
    }

    const data = await response.json()
    return data
}

export async function getUsers() {
    const token = localStorage.getItem('token')

    if (!token) {
        throw new Error('אין טוקן - המשתמש לא מחובר')
    }

    const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('שגיאה בטעינת משתמשים')
    }

    const data = await response.json()
    return data
}
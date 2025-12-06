<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ContactMessage extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'subject',
        'message',
        'status',
        'read_at',
        'replied_at',
        'reply_content',
        'replied_by',
    ];

    protected $casts = [
        'read_at' => 'datetime',
        'replied_at' => 'datetime',
    ];

    /**
     * Scope for new messages
     */
    public function scopeNew($query)
    {
        return $query->where('status', 'new');
    }

    /**
     * Scope for unread messages
     */
    public function scopeUnread($query)
    {
        return $query->whereNull('read_at');
    }

    /**
     * Scope for unanswered messages
     */
    public function scopeUnanswered($query)
    {
        return $query->whereNotIn('status', ['replied', 'resolved']);
    }

    /**
     * Mark as read
     */
    public function markAsRead()
    {
        if (!$this->read_at) {
            $this->update([
                'status' => 'read',
                'read_at' => now(),
            ]);
        }
    }

    /**
     * Send reply
     */
    public function sendReply($replyContent, $repliedBy = null)
    {
        $this->update([
            'status' => 'replied',
            'replied_at' => now(),
            'reply_content' => $replyContent,
            'replied_by' => $repliedBy,
        ]);
    }

    /**
     * Mark as resolved
     */
    public function markAsResolved()
    {
        $this->update([
            'status' => 'resolved',
        ]);
    }

    /**
     * Check if message is new
     */
    public function isNew()
    {
        return $this->status === 'new';
    }

    /**
     * Check if message has been replied to
     */
    public function hasReply()
    {
        return !empty($this->reply_content);
    }
}

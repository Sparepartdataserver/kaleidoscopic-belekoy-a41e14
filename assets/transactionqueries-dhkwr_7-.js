import{s as c}from"./index-BPItmkPV.js";class p{static async sendTransactionNotification(e,s){try{if(s!=="SPV")return{success:!1,error:"Hanya SPV yang dapat mengirim notifikasi transaksi"};const r=this.generateTransactionEmail(e),{data:n,error:t}=await c.rpc("send_email_via_resend",{recipient_email:e.requester_email,recipient_name:e.requester_name,subject_line:r.subject,html_content:r.html,transaction_id:e.transaction_id});return t?(console.error("Error sending email:",t),{success:!1,error:t.message||"Gagal mengirim email"}):n!=null&&n.success?{success:!0}:(console.error("Database function returned error:",n==null?void 0:n.error),{success:!1,error:(n==null?void 0:n.error)||"Gagal mengirim email via database"})}catch(r){return console.error("Email service error:",r),{success:!1,error:r instanceof Error?r.message:"Terjadi kesalahan pada email service"}}}static generateTransactionEmail(e){const r=`${window.location.origin}/transaction/${e.transaction_id}`;let n="",t="",i="";e.status==="CREATED"?(n="⏳ MENUNGGU PERSETUJUAN",i="SPV akan melakukan review terhadap pengajuan transaksi Anda dalam waktu segera."):e.status==="APPROVED"?(n="✅ DISETUJUI",i="Selamat! Transaksi Anda telah disetujui oleh SPV.",e.approval_reason&&(i+=`<br/><br/><strong>Alasan Persetujuan:</strong><br/>${e.approval_reason}`)):e.status==="REJECTED"&&(n="❌ DITOLAK",i="Maaf, transaksi Anda tidak dapat disetujui.",e.rejection_reason&&(i+=`<br/><br/><strong>Alasan Penolakan:</strong><br/>${e.rejection_reason}`));const l=this.getTransactionTypeLabel(e.transaction_type),o=e.sparepart_name||e.machine_name||"Item";t=`
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eee;"><strong>Jenis Transaksi:</strong></td>
        <td style="padding: 12px; border-bottom: 1px solid #eee;">${l}</td>
      </tr>
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eee;"><strong>Item:</strong></td>
        <td style="padding: 12px; border-bottom: 1px solid #eee;">${o}</td>
      </tr>
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eee;"><strong>Jumlah:</strong></td>
        <td style="padding: 12px; border-bottom: 1px solid #eee;">${e.quantity} unit</td>
      </tr>
      ${e.total_amount?`
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eee;"><strong>Total Nilai:</strong></td>
        <td style="padding: 12px; border-bottom: 1px solid #eee;">Rp ${this.formatCurrency(e.total_amount)}</td>
      </tr>
      `:""}
      <tr>
        <td style="padding: 12px;"><strong>Waktu:</strong></td>
        <td style="padding: 12px;">${this.formatDateTime(e.created_at||new Date().toISOString())}</td>
      </tr>
    `;const d=`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f5f5f5;
            }
            .container {
              max-width: 600px;
              margin: 20px auto;
              background-color: #ffffff;
              border-radius: 8px;
              overflow: hidden;
              box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            .header {
              background: linear-gradient(135deg, #800000 0%, #a00000 100%);
              color: white;
              padding: 30px 20px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
              font-weight: bold;
            }
            .status-badge {
              display: inline-block;
              background-color: rgba(255,255,255,0.2);
              padding: 8px 16px;
              border-radius: 20px;
              margin-top: 10px;
              font-weight: bold;
              font-size: 14px;
            }
            .content {
              padding: 30px 20px;
            }
            .greeting {
              font-size: 16px;
              margin-bottom: 20px;
            }
            .message {
              background-color: #f0f4f8;
              padding: 15px;
              border-left: 4px solid #800000;
              margin: 20px 0;
              border-radius: 4px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
              background-color: #fafafa;
              border-radius: 4px;
            }
            table td:first-child {
              width: 40%;
              font-weight: 600;
              background-color: #f0f0f0;
            }
            .action-button {
              display: inline-block;
              background-color: #800000;
              color: white;
              padding: 12px 30px;
              text-decoration: none;
              border-radius: 4px;
              margin-top: 20px;
              font-weight: bold;
            }
            .action-button:hover {
              background-color: #a00000;
            }
            .footer {
              background-color: #f5f5f5;
              padding: 20px;
              text-align: center;
              font-size: 12px;
              color: #666;
              border-top: 1px solid #ddd;
            }
            .footer-note {
              margin-top: 10px;
              font-style: italic;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📋 Notifikasi Transaksi Spare Parts</h1>
              <div class="status-badge">${n}</div>
            </div>
            
            <div class="content">
              <div class="greeting">
                Halo <strong>${e.requester_name}</strong>,
              </div>
              
              <div class="message">
                ${i}
              </div>

              <h3 style="color: #800000; margin-top: 30px;">Detail Transaksi</h3>
              <table>
                <tbody>
                  ${t}
                </tbody>
              </table>

              <div style="text-align: center; margin-top: 30px;">
                <a href="${r}" class="action-button">
                  Lihat Detail Transaksi
                </a>
              </div>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 14px; color: #666;">
                <p>Jika Anda memiliki pertanyaan atau memerlukan bantuan, hubungi SPV atau administrator sistem.</p>
                <p style="margin: 0;">Terima kasih,<br/>Tim Spare Parts Management</p>
              </div>
            </div>

            <div class="footer">
              <p style="margin: 0;">Spare Parts Management System v1.0</p>
              <p class="footer-note">Ini adalah email otomatis, mohon tidak membalas email ini.</p>
            </div>
          </div>
        </body>
      </html>
    `,u=`
Notifikasi Transaksi Spare Parts

Status: ${n}

Halo ${e.requester_name},

${i}

--- DETAIL TRANSAKSI ---
Jenis Transaksi: ${l}
Item: ${o}
Jumlah: ${e.quantity} unit
${e.total_amount?`Total Nilai: Rp ${this.formatCurrency(e.total_amount)}`:""}
Waktu: ${this.formatDateTime(e.created_at||new Date().toISOString())}

Silakan kunjungi sistem untuk melihat detail lengkap.

Tim Spare Parts Management
    `;return{subject:`[${e.status}] Transaksi Spare Parts - ${l}`,html:d,text:u}}static getTransactionTypeLabel(e){return{NEW_PROCUREMENT:"📦 Pengadaan Baru",OLD_PROCUREMENT:"♻️ Pengadaan Lama",USAGE:"🔧 Pemakaian",MAINTENANCE:"🔨 Perawatan"}[e]||e}static formatCurrency(e){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",minimumFractionDigits:0,maximumFractionDigits:0}).format(e)}static formatDateTime(e){const s=new Date(e);return new Intl.DateTimeFormat("id-ID",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(s)}static async logEmailActivity(e,s,r){try{await c.from("email_logs").insert({transaction_id:e,recipient_email:s,status:r,sent_at:new Date().toISOString()})}catch(n){console.warn("Failed to log email activity:",n)}}static async sendBulkTransactionNotifications(e,s){const r={successful:0,failed:0,errors:[]};for(const n of e){const t=await this.sendTransactionNotification(n,s);t.success?r.successful++:(r.failed++,t.error&&r.errors.push(`${n.requester_email}: ${t.error}`))}return r}}const _=async a=>{try{let e=c.from("sparepart_transactions").select(`
        *,
        sparepart:spareparts(id, code, name),
        machine:machines(id, code, name, location),
        rack:racks(id, code, name, location),
        requester:profiles!requested_by(id, full_name, email, role),
        approver:profiles!approved_by(id, full_name, email)
      `).order("created_at",{ascending:!1});a!=null&&a.status&&(e=e.eq("status",a.status)),a!=null&&a.transaction_type&&(e=e.eq("transaction_type",a.transaction_type)),a!=null&&a.requested_by&&(e=e.eq("requested_by",a.requested_by)),a!=null&&a.start_date&&(e=e.gte("created_at",a.start_date)),a!=null&&a.end_date&&(e=e.lte("created_at",a.end_date));const{data:s,error:r}=await e;if(r)throw r;return s}catch(e){return console.error("Error fetching transactions:",e),[]}},f=async a=>{try{const e=a.quantity*(a.unit_price||0),{data:s,error:r}=await c.from("sparepart_transactions").insert([{transaction_type:a.transaction_type,sparepart_id:a.sparepart_id||null,machine_id:a.machine_id||null,rack_id:a.rack_id||null,quantity:a.quantity,unit_price:a.unit_price||null,total_amount:e||null,procurement_details:a.procurement_details||null,usage_details:a.usage_details||null,notes:a.notes||null,requested_by:a.requested_by,status:"PENDING"}]).select().single();if(r)throw r;return{data:s,error:null}}catch(e){return console.error("Error creating transaction:",e),{data:null,error:e}}},b=async a=>{var e,s,r,n;try{if(a.userRole&&a.userRole!=="SPV")return{success:!1,error:"Hanya SPV yang dapat melakukan approval transaksi",data:null};const{data:t,error:i}=await c.from("sparepart_transactions").select(`
        *,
        sparepart:spareparts(id, code, name),
        machine:machines(id, code, name),
        requester:profiles!requested_by(id, full_name, email, role)
      `).eq("id",a.transaction_id).single();if(i)return{success:!1,error:"Transaksi tidak ditemukan",data:null};const{data:l,error:o}=await c.from("sparepart_transactions").update({status:"APPROVED",approved_by:a.approved_by,approved_by_role:a.approved_by_role||"SPV",approved_at:new Date().toISOString(),approval_reason:a.approval_reason||null,is_emergency_approval:a.is_emergency_approval||!1}).eq("id",a.transaction_id).select().single();if(o)return console.error("Error approving transaction:",o),{success:!1,error:"Gagal approve transaksi",data:null};let d=!1,u=null;if((e=t.requester)!=null&&e.email){const m=await p.sendTransactionNotification({transaction_id:a.transaction_id,transaction_type:t.transaction_type||"UNKNOWN",requester_name:t.requester.full_name||"User",requester_email:t.requester.email,sparepart_name:(s=t.sparepart)==null?void 0:s.name,machine_name:(r=t.machine)==null?void 0:r.name,quantity:t.quantity||0,status:"APPROVED",approval_reason:a.approval_reason,total_amount:t.total_amount,created_at:t.created_at},"SPV");d=m.success,u=m.error}return{success:!0,data:l,email:{sent:d,to:(n=t.requester)==null?void 0:n.email,error:u}}}catch(t){return console.error("Error in approveTransactionWithEmail:",t),{success:!1,error:t instanceof Error?t.message:"Terjadi kesalahan",data:null}}},h=async a=>{var e,s,r,n;try{if(a.userRole&&a.userRole!=="SPV")return{success:!1,error:"Hanya SPV yang dapat melakukan rejection transaksi",data:null};const{data:t,error:i}=await c.from("sparepart_transactions").select(`
        *,
        sparepart:spareparts(id, code, name),
        machine:machines(id, code, name),
        requester:profiles!requested_by(id, full_name, email, role)
      `).eq("id",a.transaction_id).single();if(i)return{success:!1,error:"Transaksi tidak ditemukan",data:null};const{data:l,error:o}=await c.from("sparepart_transactions").update({status:"REJECTED",rejected_reason:a.rejected_reason,updated_at:new Date().toISOString()}).eq("id",a.transaction_id).select().single();if(o)return console.error("Error rejecting transaction:",o),{success:!1,error:"Gagal reject transaksi",data:null};let d=!1,u=null;if((e=t.requester)!=null&&e.email){const m=await p.sendTransactionNotification({transaction_id:a.transaction_id,transaction_type:t.transaction_type||"UNKNOWN",requester_name:t.requester.full_name||"User",requester_email:t.requester.email,sparepart_name:(s=t.sparepart)==null?void 0:s.name,machine_name:(r=t.machine)==null?void 0:r.name,quantity:t.quantity||0,status:"REJECTED",rejection_reason:a.rejected_reason,total_amount:t.total_amount,created_at:t.created_at},"SPV");d=m.success,u=m.error}return{success:!0,data:l,email:{sent:d,to:(n=t.requester)==null?void 0:n.email,error:u}}}catch(t){return console.error("Error in rejectTransactionWithEmail:",t),{success:!1,error:t instanceof Error?t.message:"Terjadi kesalahan",data:null}}};export{b as a,f as c,_ as f,h as r};
